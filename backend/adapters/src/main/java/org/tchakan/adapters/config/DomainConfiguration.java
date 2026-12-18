package org.tchakan.adapters.config;

import org.springframework.aop.Advisor;
import org.springframework.aop.support.DefaultPointcutAdvisor;
import org.springframework.aop.support.annotation.AnnotationMatchingPointcut;
import org.springframework.beans.factory.config.BeanDefinition;
import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.ComponentScan;
import org.springframework.context.annotation.Configuration;
import org.springframework.context.annotation.FilterType;
import org.springframework.context.annotation.Role;
import org.springframework.transaction.TransactionManager;
import org.springframework.transaction.interceptor.MatchAlwaysTransactionAttributeSource;
import org.springframework.transaction.interceptor.TransactionInterceptor;
import org.tchakan.domain.ddd.DomainService;

/**
 * Branche le domaine sans qu'il dépende de Spring : les classes annotées @DomainService
 * deviennent des beans, et chacune de leurs méthodes publiques s'exécute dans une transaction
 * (tout est annulé si une règle métier lève une exception, ex. stock insuffisant).
 */
@Configuration
@ComponentScan(
        basePackages = "org.tchakan.domain",
        includeFilters = @ComponentScan.Filter(type = FilterType.ANNOTATION, classes = DomainService.class),
        useDefaultFilters = false)
public class DomainConfiguration {

    @Bean
    @Role(BeanDefinition.ROLE_INFRASTRUCTURE)
    public static Advisor domainServiceTransactionAdvisor(TransactionManager transactionManager) {
        TransactionInterceptor interceptor =
                new TransactionInterceptor(transactionManager, new MatchAlwaysTransactionAttributeSource());
        return new DefaultPointcutAdvisor(new AnnotationMatchingPointcut(DomainService.class, true), interceptor);
    }
}
